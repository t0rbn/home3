"use client"

import {TradfriPlug} from "@/types/tradfri";
import {useRouter} from "next/navigation";
import {startTransition, useOptimistic} from "react";
import {togglePlug} from "@/app/tradfri-service";
import {Button} from "@/components/buttons/buttons";

export function PlugButton(props: { plug: TradfriPlug }) {
    const router = useRouter();
    const [optimisticOn, setOptimisticOn] = useOptimistic(props.plug.isOn)

    const handleClick = async () => {
        startTransition(async () => setOptimisticOn(!optimisticOn))
        await togglePlug(props.plug.id)
        router.refresh()
    }

    return <Button
        onClick={handleClick}
        icon={optimisticOn ? 'toggle_on' : 'toggle_off'}
        isActive={optimisticOn}
        label={props.plug.name}
    />
}