import { Route, Redirect } from "react-router-dom";

const AdminRoute = ({ component: Component, ...rest }: any) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Route
      {...rest}
      render={(props) =>
        token && role === "admin" ? (
          <Component {...props} />
        ) : (
          <Redirect to="/home" />
        )
      }
    />
  );
};

export default AdminRoute;
