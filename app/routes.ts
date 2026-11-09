import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("tables", "routes/tables.jsx"),
  route("tables/:tableId", "routes/table-detail.jsx"),
  route("login", "routes/auth.jsx"),
  route("register", "routes/register.jsx"),
  route("profile", "routes/profile.jsx"),
  route("logout", "routes/logout.jsx"),
  route("about", "routes/about.jsx"),
  route("contact", "routes/contact.jsx"),
] satisfies RouteConfig;
