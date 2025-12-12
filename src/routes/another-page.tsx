import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/another-page")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="container mx-auto min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">Hello "/another-page"!</h1>
      <button
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        onClick={() => {
          console.log("clicked");
        }}
      >
        Click me
      </button>
    </div>
  );
}
