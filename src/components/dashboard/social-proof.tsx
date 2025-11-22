import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, PlusCircle } from "lucide-react";

const socialProofs = [
  {
    platform: "Twitter",
    handle: "@satoshi",
    metric: "2.1M Followers",
    verified: true,
  },
  {
    platform: "Lens",
    handle: "satoshi.lens",
    metric: "50k Connections",
    verified: true,
  },
  {
    platform: "Farcaster",
    handle: "satoshi",
    metric: "Not Connected",
    verified: false,
  },
];

const TwitterIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
    </svg>
)

const LensIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c2.15 0 4.166-.58 5.92-1.583a.903.903 0 0 1 .452-1.393l-2.03-1.173a.898.898 0 0 0-1.135.21c-1.12 1.35-2.76 2.19-4.59 2.19-4.04 0-7.31-3.27-7.31-7.31s3.27-7.31 7.31-7.31c1.83 0 3.47.67 4.59 2.19a.9.9 0 0 0 1.135.21l2.03-1.173a.903.903 0 0 1-.452-1.393A11.914 11.914 0 0 0 12 0Z"/>
    </svg>
)

const FarcasterIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692a8.308 8.308 0 1 1 0 16.616A8.308 8.308 0 0 1 12 3.692zm-3.077 3.077v1.846h6.154V6.769zm6.154 3.693H6.769v1.846h8.308v-1.846zm0 3.692H9.846v1.846h4.615v-1.846z"/>
    </svg>
)
const platformIcons: { [key: string]: React.ComponentType } = {
  Twitter: TwitterIcon,
  Lens: LensIcon,
  Farcaster: FarcasterIcon,
};


export function SocialProof() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Social Proof</CardTitle>
        <CardDescription>
          Connections and activity from social graphs.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-4">
          {socialProofs.map((proof) => {
            const Icon = platformIcons[proof.platform];
            return (
              <div
                key={proof.platform}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    {Icon && <Icon />}
                  </div>
                  <div>
                    <p className="font-semibold">{proof.platform}</p>
                    <p className="text-sm text-muted-foreground">{proof.handle}</p>
                  </div>
                </div>
                {proof.verified ? (
                  <Badge variant="outline">{proof.metric}</Badge>
                ) : (
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                    <Link className="mr-2 h-3 w-3" />
                    Connect
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
