import type { PlatformId } from '@/shared/platforms';
import { publicUrl } from '@/shared/publicUrl';

/**
 * The OS Academy logo: the graduation cap, code brackets and open book on the
 * cyan-to-violet tile. The full-size artwork lives in brand/; this is the
 * 256px web copy in public/brand/, cropped to the tile.
 */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <img
      src={publicUrl('brand/os-academy.png')}
      width={size}
      height={size}
      className={className}
      alt=""
      decoding="async"
    />
  );
}

/**
 * Each platform's logo: AIGoPath's hexagon, TurkishPath's eight-pointed star,
 * KurdishPath's sun and EnglishPath's crest. The full-size artwork lives in
 * brand/<platform>.png; these are the web copies in public/brand/, cropped to
 * the badge. EnglishPath's is drawn as vector art instead, which stays crisp
 * at every size the shell asks for. The icon tiles drop their accent
 * background for them.
 */
const BADGE_FILE: Record<PlatformId, string> = {
  programming: publicUrl('brand/programming.png'),
  turkish: publicUrl('brand/turkish.png'),
  kurdish: publicUrl('brand/kurdish.png'),
  english: publicUrl('brand/english.svg'),
};

export function PlatformGlyph({ platform, size = 24 }: { platform: PlatformId; size?: number }) {
  return (
    <img
      src={BADGE_FILE[platform]}
      width={size}
      height={size}
      className="os-platform-logo"
      alt=""
      decoding="async"
    />
  );
}
