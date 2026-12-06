import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import type { SkillData } from "@/types";

const MASTERY_VALUES = {
  Novice: 5,
  Advanced: 25,
  Competent: 55,
  Proficient: 85,
  Expert: 100,
};

function ProgressBar({ name, mastery }: Partial<SkillData>) {
  return (
    <Progress value={MASTERY_VALUES[mastery!]} className="w-full max-w-50 flex">
      <ProgressValue />
      <ProgressLabel>{name}</ProgressLabel>
    </Progress>
  );
}

export default ProgressBar;
