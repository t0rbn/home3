"use client"

import {TradfriLight} from "@/types/tradfri";
import {ButtonGroup} from "@/components/buttons/button-group";
import {useRouter} from "next/navigation";
import {startTransition, useOptimistic} from "react";
import {setLightBrightness, setLightColor} from "@/app/tradfri-service";
import config from '@/config.json'
import {List} from "@/components/layout/layouts";
import {ModalBottomSheet} from "@/components/modal-bottom-sheet/modal-bottom-sheet";
import {Button} from "@/components/buttons/buttons";

function BrightnessControls(props: { light: TradfriLight }) {
    const router = useRouter()
    const [optimisticBrightness, setOptimisticBrightness] = useOptimistic(.01 * (Math.ceil(100 * props.light.brightness))) // tradfri scenes set to not quite the correct value, e.g. 0.749 for .75

    const handleClick = async (brightness: number) => {
        startTransition(() => setOptimisticBrightness(brightness))
        await setLightBrightness(props.light.id, brightness)
        router.refresh()
    }

    const stops = [
        {icon: 'power_settings_new', value: 0, activeFn: () => !!optimisticBrightness},
        {value: 0.01},
        {value: 0.25},
        {value: 0.5},
        {value: 0.75},
        {value: 1}
    ]

    return <ButtonGroup label="Brightness" connected>
        {
            stops.map(stop => <Button
                icon={stop.icon}
                onClick={() => handleClick(stop.value)}
                isActive={stop.activeFn ? stop.activeFn() : optimisticBrightness >= stop.value}
                key={stop.value}
            />)
        }
    </ButtonGroup>
}

function WhiteSpectrumControls(props: { light: TradfriLight }) {
    const router = useRouter();
    const handleClick = (c: string) => setLightColor(props.light.id, c).then(router.refresh)

    if (props.light.spectrum === 'none') {
        return null
    }


    return <ButtonGroup label="White Spectrum" connected>
        {
            config.tradfri.colors.white.map(c => <Button
                onClick={() => handleClick(c)}
                style={{backgroundColor: c}}
                key={c}
            />)
        }
    </ButtonGroup>
}

function RgbSpectrumControls(props: { light: TradfriLight }) {
    const router = useRouter();
    const handleClick = (c: string) => setLightColor(props.light.id, c).then(router.refresh)

    if (props.light.spectrum !== 'rgb') {
        return null
    }

    return <ButtonGroup label="RGB">
        {
            config.tradfri.colors.rgb.map(c => <Button
                onClick={() => handleClick(c)}
                style={{backgroundColor: c}}
                key={c}
            />)
        }
    </ButtonGroup>
}

export function LightButton(props: { light: TradfriLight }) {
    const modalId = `light-${props.light.id}`

    return <>
        <Button
            command="show-modal"
            commandFor={modalId}

            icon="lightbulb_2"
            label={props.light.name}
            isActive={props.light.brightness > 0}
        />

        <ModalBottomSheet id={modalId}>
            <List bigSpace>
                <h1>{props.light.name}</h1>
                <BrightnessControls light={props.light}/>
                {props.light.spectrum !== 'none' && <WhiteSpectrumControls light={props.light}/>}
                {props.light.spectrum === 'rgb' && <RgbSpectrumControls light={props.light}/>}
            </List>
        </ModalBottomSheet>
    </>
}