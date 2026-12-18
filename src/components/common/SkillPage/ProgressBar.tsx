import { Progress, ProgressLabel } from "@/components/ui/progress";

const INDICATOR_VALUES = {
  1: {
    value: 20,
    track: "var(--mastery-novice-track)",
    indicator: "var(--mastery-novice-fill)",
  },
  2: {
    value: 40,
    track: "var(--mastery-advanced-track)",
    indicator: "var(--mastery-advanced-fill)",
  },
  3: {
    value: 60,
    track: "var(--mastery-competent-track)",
    indicator: "var(--mastery-competent-fill)",
  },
  4: {
    value: 80,
    track: "var(--mastery-proficient-track)",
    indicator: "var(--mastery-proficient-fill)",
  },
  5: {
    value: 100,
    track: "var(--mastery-expert-track)",
    indicator: "var(--mastery-expert-fill)",
  },
} as const;

export type IndicatorValuesType = keyof typeof INDICATOR_VALUES;

interface Props {
  name: string;
  indicatorValue: IndicatorValuesType;
}

function ProgressBar({
  name,
  indicatorValue,
}: Props) {
  const currentIndicator = INDICATOR_VALUES[indicatorValue];

  return (
    <Progress
      value={currentIndicator.value}
      className="flex-row-reverse flex-nowrap items-center justify-end gap-3 p-5"
      trackClassName="h-1 w-14 shrink-0"
      trackStyle={{ backgroundColor: currentIndicator.track }}
      indicatorStyle={{ backgroundColor: currentIndicator.indicator }}
    >
      <ProgressLabel className="font-normal text-(--main-gray-dark)">
        {name}
      </ProgressLabel>
    </Progress>
  );
}

export default ProgressBar;
