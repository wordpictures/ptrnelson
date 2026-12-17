import { Navigate } from "react-router";

export const meta = () => [{ title: "Peter Nelson" }, { name: "robots", content: "noindex" }];

/** Unknown URLs go back to the homepage. */
export default function CatchAll() {
  return <Navigate to="/" replace />;
}
