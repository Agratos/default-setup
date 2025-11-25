import MantineProviderWrapper from "./mantine";
import ReactQueryProvider from "./react-query";
import RouterProviderWrapper from "./react-router";

export default function Providers() {
  return (
    <ReactQueryProvider>
      <MantineProviderWrapper>
        <RouterProviderWrapper />
      </MantineProviderWrapper>
    </ReactQueryProvider>
  );
}
