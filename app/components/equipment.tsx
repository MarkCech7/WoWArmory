import transmogIcon from "~/assets/armory-assets/transmogrify_border.png";
import { itemBorderColor, emptySlotIcon } from "~/components/constants";
import { ItemTooltip } from "~/components/item";
import { Tooltip } from "radix-ui";

type SetPiece = { item_id: number; name: string; equipped: boolean };
type SetSpell = {
  spell_id: number;
  threshold: number;
  description: string;
  active: boolean;
};
type ItemSetInfo = {
  id: number;
  name: string;
  equipped_count: number;
  pieces: SetPiece[];
  spells: SetSpell[];
};

export function ItemIcon(props: {
  slot: any;
  slotNumber: number;
  item_set_data: Record<number, ItemSetInfo>;
  side?: "left" | "right";
  modernTooltip?: boolean;
}) {
  const iconToDisplay = props.slot
    ? props.slot.icon_name
    : emptySlotIcon(props.slotNumber);

  return (
    <Tooltip.Provider delayDuration={0}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <div
            className="w-13 h-13 flex-shrink-0 relative"
            style={{ zIndex: 12 }}
          >
            <div
              style={{
                backgroundImage: `url(/app/assets/icons/${iconToDisplay}.png)`,
                backgroundSize: "110%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                width: "100%",
                height: "100%",
              }}
              className={
                props.slot
                  ? `border-1 ${itemBorderColor(
                      props.slot.overall_quality_id,
                    )} rounded-[5px]`
                  : ""
              }
            />
            {props.slot?.transmog_item_name && (
              <img
                src="/app/assets/armory-assets/transmogrify_border.png"
                alt="Transmogrified"
                className="absolute bottom-0 w-[20px] h-[20px] pointer-events-none z-10 opacity-90"
              />
            )}
          </div>
        </Tooltip.Trigger>
        {props.slot && (
          <Tooltip.Portal>
            <Tooltip.Content
              side="right"
              sideOffset={20}
              className="text-gray-300 font-medium text-xs min-w-60 max-w-78 bg bg-tooltip-bg/90 p-2 rounded shadow-lg border border-white/30 z-50"
            >
              <ItemTooltip
                slot={props.slot}
                item_set_data={props.item_set_data}
              />
            </Tooltip.Content>
          </Tooltip.Portal>
        )}
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
