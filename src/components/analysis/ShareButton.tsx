import type { ReactElement } from 'react';
import { Linkedin, Share2, Twitter } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { APP_NAME, APP_URL } from '@/lib/constants';

interface ShareButtonProps {
  score: number;
  username: string;
  analysisId: string;
}

/**
 * Social share button component
 */
export function ShareButton({ score, username, analysisId }: ShareButtonProps): ReactElement {
  const shareUrl = `${APP_URL}/analyze/${analysisId}`;
  const shareText = `I scored ${score}/100 on ${APP_NAME}! Check your GitHub profile score:`;

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}&hashtags=GitRoast,GitHub,Developer`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  const handleCopyLink = async (): Promise<void> => {
    await navigator.clipboard.writeText(shareUrl);
    // TODO: Show toast notification
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share your score</DialogTitle>
          <DialogDescription>
            Let everyone know how your GitHub profile scored!
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          {/* Share message preview */}
          <div className="rounded-lg bg-surface p-4">
            <p className="text-sm text-text">{shareText}</p>
            <p className="mt-1 text-xs text-text-muted">{shareUrl}</p>
          </div>

          {/* Social buttons */}
          <div className="flex gap-2">
            <Button asChild variant="outline" className="flex-1">
              <a href={twitterUrl} target="_blank" rel="noopener noreferrer">
                <Twitter className="mr-2 h-4 w-4" />
                Twitter
              </a>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>

          {/* Copy link */}
          <Button variant="secondary" onClick={() => void handleCopyLink()}>
            Copy Link
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
