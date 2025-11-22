import Image from "next/image";
import { FileText, ThumbsUp } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const credentials = [
  { name: "Verified Developer", source: "Gitcoin Passport" },
  { name: "ETH Global Istanbul Finalist", source: "POAP" },
  { name: "Member of 'Devs' Guild", source: "Guild.xyz" },
];

const endorsements = [
  {
    name: "Vitalik B.",
    comment: "Excellent smart contract audit skills.",
    avatarId: "user-avatar-2",
  },
  {
    name: "Hal F.",
    comment: "Top-tier contributor to our open-source repo.",
    avatarId: "user-avatar-3",
  },
];

export function Credentials() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Credentials & Endorsements</CardTitle>
        <CardDescription>
          Verified on-chain credentials and endorsements.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-6">
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span>Verified Credentials</span>
          </h3>
          <div className="space-y-2">
            {credentials.map((cred, index) => (
              <div
                key={index}
                className="flex items-center justify-between text-sm"
              >
                <p className="font-medium">{cred.name}</p>
                <Badge variant="secondary">{cred.source}</Badge>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <ThumbsUp className="h-4 w-4" />
            <span>Endorsements</span>
          </h3>
          <div className="space-y-4">
            {endorsements.map((endorsement, index) => {
              const avatar = PlaceHolderImages.find(
                (img) => img.id === endorsement.avatarId
              );
              return (
                <div key={index} className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border">
                    {avatar && (
                      <Image
                        src={avatar.imageUrl}
                        alt={avatar.description}
                        width={32}
                        height={32}
                        data-ai-hint={avatar.imageHint}
                      />
                    )}
                    <AvatarFallback>{endorsement.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{endorsement.name}</p>
                    <p className="text-sm text-muted-foreground">
                      "{endorsement.comment}"
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
