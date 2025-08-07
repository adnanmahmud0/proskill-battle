import { Button } from "@/components/ui/button";
import { Navbar1Props } from "@/types/Types";


const AuthButtons = ({ auth }: { auth: Navbar1Props["auth"] }) => (
  <div className="flex gap-2">
    <Button asChild variant="outline" size="sm">
      <a href={auth?.login.url}>{auth?.login.title}</a>
    </Button>
    <Button asChild size="sm">
      <a href={auth?.signup.url}>{auth?.signup.title}</a>
    </Button>
  </div>
);

export { AuthButtons };