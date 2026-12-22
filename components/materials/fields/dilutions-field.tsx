import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusIcon, MinusIcon } from "lucide-react";
import { useState } from "react";

interface DilutionsFieldProps {
  dilutions: number[];
  onChange: (dilutions: number[]) => void;
}

// Holds the typed text while editing, so partial entries such as "0.000" are not
// rewritten to "0". Only values above 0 are saved.
const DilutionInput = ({
  dilution,
  onCommit,
}: {
  dilution: number;
  onCommit: (dilution: number) => void;
}) => {
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <Input
      type="number"
      placeholder="Dilution"
      min={0}
      max={100}
      step="any"
      value={draft ?? `${dilution}`}
      onChange={(e) => {
        setDraft(e.target.value);
        const newValue = Number(e.target.value);
        if (newValue > 0) onCommit(Math.min(100, newValue));
      }}
      onBlur={() => setDraft(null)}
      className="-webkit-inner-spin-button: pr-8"
    />
  );
};

export const DilutionsField: React.FC<DilutionsFieldProps> = ({
  dilutions,
  onChange,
}) => (
  <div>
    <Label className="mb-1 block text-sm font-medium">My Dilutions</Label>
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="flex flex-col gap-y-2">
          <div className="flex items-center">
            <div className="relative flex-1">
              <Input type="number" value={100} disabled />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            </div>
          </div>
          {dilutions.map((dilution, index) => (
            <div key={index} className="flex items-center">
              <div className="relative flex-1">
                <DilutionInput
                  dilution={dilution}
                  onCommit={(newValue) => {
                    const newDilutions = [...dilutions];
                    newDilutions[index] = newValue;
                    onChange(newDilutions);
                  }}
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  const newDilutions = [...dilutions];
                  newDilutions.splice(index, 1);
                  onChange(newDilutions);
                }}
                className="ml-2"
              >
                <MinusIcon className="h-3 w-3" />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onChange([...dilutions, 10])}
          >
            <PlusIcon className="h-3 w-3 mr-1" />
            Add Dilution
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  </div>
);
