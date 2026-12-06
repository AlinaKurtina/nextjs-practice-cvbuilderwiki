import { Progress, ProgressLabel } from "@/components/ui/progress";
import type { SkillData } from "@/types";

const MASTERY_VALUES = {
  Novice: {
    value: 20,
    track: "var(--mastery-novice-track)",
    indicator: "var(--mastery-novice-fill)",
  },
  Advanced: {
    value: 40,
    track: "var(--mastery-advanced-track)",
    indicator: "var(--mastery-advanced-fill)",
  },
  Competent: {
    value: 60,
    track: "var(--mastery-competent-track)",
    indicator: "var(--mastery-competent-fill)",
  },
  Proficient: {
    value: 80,
    track: "var(--mastery-proficient-track)",
    indicator: "var(--mastery-proficient-fill)",
  },
  Expert: {
    value: 100,
    track: "var(--mastery-expert-track)",
    indicator: "var(--mastery-expert-fill)",
  },
} as const;

function ProgressBar({ name, mastery }: Partial<SkillData>) {
  const currentSkill = MASTERY_VALUES[mastery!];

  return (
    <Progress
      value={currentSkill.value}
      className="flex-row-reverse flex-nowrap items-center justify-end gap-3 p-5"
      trackClassName="h-1 w-14 shrink-0"
      trackStyle={{ backgroundColor: currentSkill.track }}
      indicatorStyle={{ backgroundColor: currentSkill.indicator }}
    >
      <ProgressLabel className="font-normal text-(--main-gray-dark)">
        {name}
      </ProgressLabel>
    </Progress>
  );
}

export default ProgressBar;

