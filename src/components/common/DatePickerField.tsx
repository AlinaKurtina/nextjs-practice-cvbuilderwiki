import { cn } from "cn";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { type SetStateAction, useState } from "react";
import type { Matcher } from "react-day-picker";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { PropsWithPlaceholder } from "@/types";

interface Props extends PropsWithPlaceholder {
  name: string;
  label?: string;
  defaultValue?: Date | string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  disabledDates?: Matcher | Matcher[];
  isRequired?: boolean;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export function DatePickerField({
  name,
  label,
  placeholder = "End Date",
  defaultValue,
  isDisabled = false,
  isInvalid = false,
  disabledDates = [],
  isRequired,
}: Props) {
  const [date, setDate] = useState<Date | undefined>(() =>
    defaultValue ? new Date(defaultValue) : undefined,
  );
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"days" | "months" | "years">("days");
  const [month, setMonth] = useState<Date>(() => date ?? new Date());

  const year = month.getFullYear();
  const monthIdx = month.getMonth();
  const startYear = Math.floor(year / 12) * 12 - 2;
  const formatted = date ? date.toLocaleDateString("en-CA") : "";

  const shift = (dir: -1 | 1) =>
    setMonth(
      new Date(
        year + (view === "days" ? 0 : dir * (view === "years" ? 12 : 1)),
        monthIdx + (view === "days" ? dir : 0),
        1,
      ),
    );

  return (
    <FlexWrapper className="group flex-col items-start relative w-full max-w-140">
      <label
        htmlFor={name}
        className={cn(
          "block text-xs mb-1 transition-opacity duration-150 text-(--input-label)",
          date || open || isDisabled
            ? "opacity-100"
            : "opacity-0 group-focus-within:opacity-100",
        )}
      >
        {label ?? placeholder}
      </label>

      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setView("days");
        }}
      >
        <PopoverTrigger
          render={
            <button
              id={name}
              type="button"
              disabled={isDisabled}
              aria-invalid={isInvalid}
              className={cn(
                "flex items-center justify-between w-full h-11 px-3 rounded-none bg-transparent text-sm text-left",
                "border border-(--input-border) transition-colors outline-none",
                "hover:border-(--input-border-hover) focus:border-(--input-border-hover) data-popup-open:border-(--input-border-hover)",
                "disabled:bg-(--input-border) disabled:border-(--input-border) disabled:text-(--input-disabled-text) disabled:cursor-not-allowed",
                "aria-invalid:border-(--input-error) aria-invalid:hover:border-(--input-error)",
              )}
            />
          }
        >
          <span
            className={date ? "text-(--input-text)" : "text-(--input-border)"}
          >
            {formatted || placeholder}
          </span>
          <CalendarIcon className="size-4 text-(--main-gray-dark) shrink-0" />
        </PopoverTrigger>

        <PopoverContent
          align="start"
          sideOffset={0}
          className="w-80 p-5 rounded-none bg-white border-border shadow-md"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 text-sm font-medium">
              <button
                type="button"
                onClick={() => setView(view === "months" ? "days" : "months")}
                className={cn(
                  "cursor-pointer hover:text-(--main-red)",
                  view === "months"
                    ? "text-(--main-red)"
                    : "text-(--input-text)",
                )}
              >
                {MONTHS[monthIdx]}
              </button>
              <button
                type="button"
                onClick={() => setView(view === "years" ? "days" : "years")}
                className={cn(
                  "cursor-pointer hover:text-(--main-red)",
                  view === "years"
                    ? "text-(--main-red)"
                    : "text-(--input-text)",
                )}
              >
                {year}
              </button>
            </div>

            <div className="flex items-center gap-2">
              {([-1, 1] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => shift(dir)}
                  className="flex items-center justify-center size-7 rounded-full border border-(--input-border) text-(--main-gray-dark) hover:border-(--input-border-hover) cursor-pointer"
                >
                  {dir === -1 ? (
                    <ChevronLeft className="size-3.5" />
                  ) : (
                    <ChevronRight className="size-3.5" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {view === "days" && (
            <Calendar
              required={isRequired}
              mode="single"
              month={month}
              onMonthChange={setMonth}
              selected={date}
              disabled={disabledDates}
              showOutsideDays
              hideNavigation
              formatters={{ formatWeekdayName: (d) => WEEKDAYS[d.getDay()] }}
              onSelect={(selected: SetStateAction<Date | undefined>) => {
                setDate(selected);
                if (selected) setOpen(false);
              }}
              className="p-0 w-full"
              classNames={{
                month_caption: "hidden",
                weekday: "text-(--input-text) font-medium text-xs w-9",
                day: "p-0 text-center text-xs",
                day_button: cn(
                  "size-7.5 rounded-full font-normal text-(--input-text) hover:bg-(--main-white) cursor-pointer",
                  "data-[selected-single=true]:bg-(--main-red) data-[selected-single=true]:text-white data-[selected-single=true]:font-medium data-[selected-single=true]:hover:bg-(--main-red)",
                ),
                outside: "[&_button]:text-(--main-gray)",
                disabled:
                  "[&_button]:line-through [&_button]:text-(--main-gray) [&_button]:cursor-not-allowed",
              }}
            />
          )}

          {view !== "days" && (
            <div className="grid grid-cols-3 gap-y-3 gap-x-2 py-2 text-center text-xs">
              {(view === "months"
                ? MONTHS
                : Array.from({ length: 12 }, (_, i) => startYear + i)
              ).map((item, idx) => {
                const isActive =
                  view === "months" ? idx === monthIdx : item === year;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setMonth(
                        view === "months"
                          ? new Date(year, idx, 1)
                          : new Date(Number(item), monthIdx, 1),
                      );
                      setView(view === "months" ? "days" : "months");
                    }}
                    className={cn(
                      "py-1.5 px-2 rounded-xs cursor-pointer transition-colors",
                      isActive
                        ? "bg-(--main-red) text-white font-medium"
                        : "text-(--input-text) hover:bg-(--main-white)",
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          )}
        </PopoverContent>
      </Popover>

      <input
        type="hidden"
        name={name}
        value={formatted}
        disabled={isDisabled}
      />
    </FlexWrapper>
  );
}

export default DatePickerField;
