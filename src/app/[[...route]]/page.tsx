import RouteView from "./route-view";

export function generateStaticParams() {
  return [{ route: [] }];
}

export default function Page() {
  return <RouteView />;
}
