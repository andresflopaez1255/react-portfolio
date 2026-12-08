import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("renders selected projects and career history from the bundled data in both languages", () => {
  render(<App />);

  const main = within(screen.getByRole("main"));
  expect(main.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
    "Stack técnico",
    "Proyectos",
    "Experiencia profesional",
  ]);
  expect(screen.getByRole("link", { name: "Visitar sitio · AnimeCraft" })).toHaveAttribute(
    "href",
    "https://animecraft.lat/",
  );
  expect(screen.queryByRole("link", { name: "Ver código · AnimeCraft" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ver código · TCG Data" })).toHaveAttribute(
    "href",
    "https://github.com/andresflopaez1255/PokeTcgData",
  );
  expect(screen.getByRole("link", { name: "Ver demo · TCG Data" })).toHaveAttribute(
    "href",
    "https://appetize.io/app/b_ju7kn3mhq4d7xmte6bjedpreaa?autoplay=true",
  );
  expect(screen.getByRole("heading", { name: "YMS" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Google Play · YMS" })).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.yms.appclient&hl=es_CO",
  );
  expect(screen.queryByRole("link", { name: "Ver código · YMS" })).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "SoftwareOne" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "English" }));

  expect(screen.getByRole("link", { name: "Watch demo · TCG Data" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Work experience" })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
});
