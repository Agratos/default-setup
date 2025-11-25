/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Center } from '@mantine/core';
import { MantineReactTable, type MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';

import { B2, H3 } from '@/shared/ui/typography';

import classes from './c-table.module.css';

const CONTAINER_PADDING_X = 16;

export type ExtendedColumnDef<TData extends Record<string, any>> = MRT_ColumnDef<TData> & {
	headerAlign?: 'left' | 'center' | 'right';
};

export type CTableOptions = {
	headerHeight?: number;
	rowHeight?: number;
	maxRow?: number;
};

export interface CTableProps<TData extends Record<string, any>> {
	columns: ExtendedColumnDef<TData>[];
	data: TData[];
	rowIdKey?: keyof TData & string;
	options?: CTableOptions;
	onRowClick?: (e: React.MouseEvent<HTMLTableRowElement, MouseEvent>, row: TData) => void;
}

function processColumns<TData extends Record<string, any>>(
	columns: ExtendedColumnDef<TData>[]
): MRT_ColumnDef<TData>[] {
	const process = (col: ExtendedColumnDef<TData>): MRT_ColumnDef<TData> => {
		if (col.columns?.length) {
			return { ...col, columns: col.columns.map(process) as any };
		}

		const accessorKey = col.accessorKey as string | undefined;

		return {
			...col,
			Header: col.Header ?? (
				<B2
					fw={600}
					style={{
						borderColor: 'inherit',
						textAlign: col.headerAlign ?? 'center',
						width: '100%',
					}}
				>
					{typeof col.header === 'string' ? col.header : col.header}
				</B2>
			),
			Cell:
				col.Cell ??
				((ctx) => {
					const v =
						typeof col.accessorFn === 'function'
							? col.accessorFn(ctx.row.original)
							: accessorKey
								? (ctx.row.original as any)?.[accessorKey]
								: undefined;

					return (
						<Center style={{ borderColor: 'inherit' }}>
							<B2 flex={1} ta='center'>
								{v ?? ''}
							</B2>
						</Center>
					);
				}),
		};
	};

	return columns.map(process);
}

function collectLeafColumns<TData extends Record<string, any>>(cols: MRT_ColumnDef<TData>[]): MRT_ColumnDef<TData>[] {
	const out: MRT_ColumnDef<TData>[] = [];
	const walk = (list: MRT_ColumnDef<TData>[]) => {
		list.forEach((c) => {
			const children = (c as any).columns as MRT_ColumnDef<TData>[] | undefined;
			if (children?.length) walk(children);
			else out.push(c);
		});
	};
	walk(cols);
	return out;
}

function calcColumnSizing<TData extends Record<string, any>>(
	containerWidth: number,
	leafColumns: MRT_ColumnDef<TData>[]
): Record<string, number> | undefined {
	if (!containerWidth || !leafColumns.length) return undefined;

	const weights = leafColumns.map((c) => {
		const w = typeof (c as any).size === 'number' ? (c as any).size : 1;
		return Math.max(0, w);
	});
	const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
	const usableWidth = Math.max(0, containerWidth);

	const sizing: Record<string, number> = {};
	let allocated = 0;

	leafColumns.forEach((col, i) => {
		const id = (col.id ?? (col as any).accessorKey ?? String(i)) as string;
		let px: number;
		if (i < leafColumns.length - 1) {
			px = Math.max(0, Math.round((weights[i] / totalWeight) * usableWidth));
			allocated += px;
		} else {
			px = Math.max(0, usableWidth - allocated);
		}
		sizing[id] = px;
	});

	return sizing;
}

/** ----- component ----- */
export function CTable<TData extends Record<string, any>>({
	columns,
	data,
	rowIdKey,
	onRowClick,
	options,
}: CTableProps<TData>) {
	const [selectedRowId, setSelectedRowId] = useState<number | string | null>(null);

	const containerRef = useRef<HTMLDivElement | null>(null);
	const [measured, setMeasured] = useState(false);
	const [containerWidth, setContainerWidth] = useState(0);

	const HEAD_H = options?.headerHeight ?? 50;
	const ROW_H = options?.rowHeight ?? 50;
	const MAX_BODY = (options?.maxRow ?? 0) * ROW_H;
	const maxHeight = HEAD_H + MAX_BODY;

	useLayoutEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		const measureNow = () => {
			const cr = el.getBoundingClientRect();
			const w = Math.max(0, cr.width - CONTAINER_PADDING_X);
			if (w > 0) setContainerWidth(w);
		};

		measureNow();

		const ro = new ResizeObserver((entries) => {
			const cr = entries[0]?.contentRect;
			if (cr?.width) {
				const w = Math.max(0, cr.width - CONTAINER_PADDING_X);
				setContainerWidth(w);
			}
		});
		ro.observe(el);

		return () => ro.disconnect();
	}, []);

	useEffect(() => {
		if (measured) return;
		const raf = requestAnimationFrame(() => {
			const el = containerRef.current;
			if (!el) {
				setMeasured(true);
				return;
			}
			const cr = el.getBoundingClientRect();
			const w = Math.max(0, cr.width - CONTAINER_PADDING_X);
			if (w > 0) setContainerWidth(w);
			setMeasured(true);
		});
		return () => cancelAnimationFrame(raf);
	}, [measured]);

	const processedColumns = processColumns(columns);
	const leafColumns = collectLeafColumns(processedColumns);
	const columnSizing = calcColumnSizing(containerWidth, leafColumns);

	const table = useMantineReactTable({
		columns: processedColumns,
		data,

		...(columnSizing ? { state: { columnSizing } } : {}),

		layoutMode: 'grid',
		enableRowVirtualization: true,
		enableStickyHeader: true,

		enableColumnActions: false,
		enableBottomToolbar: false,
		enablePagination: false,
		enableColumnFilters: false,
		enableGlobalFilter: false,
		enableSorting: false,
		enableColumnDragging: false,
		enableTopToolbar: false,

		columnResizeMode: 'onChange',

		mantineTableProps: {
			className: classes.table,
			withTableBorder: false,
			withColumnBorders: false,
			highlightOnHover: false,
			striped: false,
			style: {
				['--table-border-color' as any]: 'none',
			},
		},
		mantinePaperProps: {
			className: classes.paper,
			shadow: 'none',
		},
		mantineTableContainerProps: {
			ref: containerRef,
			className: classes.container,
			style: {
				visibility: measured ? 'visible' : 'hidden',
			},
		},
		mantineTableHeadCellProps: {
			className: classes.th,
			...(options?.headerHeight ? { style: { height: options.headerHeight } } : {}),
		},
		mantineTableBodyCellProps: {
			className: classes.td,
		},

		mantineTopToolbarProps: { style: { minHeight: 48 } },
		initialState: { density: 'xs' },
		rowVirtualizerOptions: { overscan: 10 },

		renderEmptyRowsFallback: () => (
			<Center bg={'var(--other-color-g70)'} flex={1}>
				<H3>데이터가 없습니다.</H3>
			</Center>
		),

		mantineTableBodyRowProps: onRowClick
			? ({ row: { original } }) => {
					const rowId = rowIdKey ? (original as any)[rowIdKey] : undefined;
					const isSelected = selectedRowId === rowId;
					return {
						onClick: (e: React.MouseEvent<HTMLTableRowElement, MouseEvent>) => {
							setSelectedRowId(rowId ?? null);
							onRowClick(e, original);
						},
						className: isSelected ? classes.selectedRow : undefined,
						style: {
							cursor: 'pointer',
							transition: 'background-color 0.12s ease',
						},
					};
				}
			: undefined,
	});

	return (
		<div
			className={classes.root}
			style={{
				height: options?.maxRow ? maxHeight : '100%',
				width: '100%',
			}}
		>
			<MantineReactTable table={table} />
		</div>
	);
}
