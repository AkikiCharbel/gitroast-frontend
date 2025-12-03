import type { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Flame, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCreateAnalysis } from '@/features/analysis/hooks/useAnalysis';
import { useToast } from '@/store/uiStore';
import { GITHUB_USERNAME_MAX_LENGTH, GITHUB_USERNAME_REGEX } from '@/lib/constants';

/**
 * Validation schema for username input
 */
const usernameSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .max(GITHUB_USERNAME_MAX_LENGTH, `Username must be at most ${GITHUB_USERNAME_MAX_LENGTH} characters`)
    .regex(GITHUB_USERNAME_REGEX, 'Invalid GitHub username format'),
});

type UsernameFormData = z.infer<typeof usernameSchema>;

/**
 * Username input form for starting an analysis
 */
export function UsernameForm(): ReactElement {
  const navigate = useNavigate();
  const { showError } = useToast();
  const createAnalysis = useCreateAnalysis();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UsernameFormData>({
    resolver: zodResolver(usernameSchema),
    defaultValues: {
      username: '',
    },
  });

  const onSubmit = (data: UsernameFormData): void => {
    createAnalysis.mutate(
      { username: data.username },
      {
        onSuccess: (response) => {
          navigate(`/analyze/${response.id}`);
        },
        onError: (error) => {
          showError(error.message, 'Analysis Failed');
        },
      },
    );
  };

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        {/* Username input with prefix */}
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 select-none text-text-muted">
            github.com/
          </span>
          <Input
            {...register('username')}
            placeholder="torvalds"
            className="pl-[105px]"
            disabled={createAnalysis.isPending}
            error={errors.username !== undefined}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        {/* Submit button */}
        <Button
          type="submit"
          size="lg"
          variant="roast"
          disabled={createAnalysis.isPending}
          className="min-w-[140px]"
        >
          {createAnalysis.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Flame className="h-4 w-4" />
              Roast Me
            </>
          )}
        </Button>
      </div>

      {/* Error message */}
      {errors.username ? (
        <p className="text-sm text-error">{errors.username.message}</p>
      ) : null}
    </form>
  );
}
