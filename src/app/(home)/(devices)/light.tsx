"use client"

import {TradfriLight} from "@/types/tradfri";
import {useRouter} from "next/navigation";
import {startTransition, useOptimistic} from "react";
import {setLightBrightness, setLightColor} from "@/app/tradfri-service";
import config from '@/config.json'
import {Grid, List} from "@/components/layout/layouts";
import {ModalBottomSheet} from "@/components/modal-bottom-sheet/modal-bottom-sheet";
import {Button} from "@/components/buttons/buttons";
import styles from "./lights.module.css"

function BrightnessControls(props: { light: TradfriLight }) {
    const router = useRouter()
    const [optimisticBrightness, setOptimisticBrightness] = useOptimistic(.01 * (Math.ceil(100 * props.light.brightness))) // tradfri scenes set to not quite the correct value, e.g. 0.749 for .75

    const handleClick = async (brightness: number) => {
        startTransition(() => setOptimisticBrightness(brightness))
        await setLightBrightness(props.light.id, brightness)
        router.refresh()
    }

    const stops = [0.01, 0.25, 0.5, 0.75, 1]

    return <div className={styles.controlContainer}>
        <label>Brightness</label>
        <div className={styles.brightnessButtonContainer}>
        <Button icon="power_settings_new" onClick={() => handleClick(0)} />
        <div className={styles.connected}>
            {
                stops.map(stop => <Button
                    onClick={() => handleClick(stop)}
                    isActive={optimisticBrightness >= stop}
                    key={stop}
                />)
            }
        </div>
        </div>
    </div>
}

function WhiteSpectrumControls(props: { light: TradfriLight }) {
    const router = useRouter();
    const handleClick = (c: string) => setLightColor(props.light.id, c).then(router.refresh)

    if (props.light.spectrum === 'none') {
        return null
    }


    return <div className={styles.controlContainer}>
        <label>White Spectrum</label>
        <div className={styles.connected}>
            {
                config.tradfri.colors.white.map(c => <Button
                    onClick={() => handleClick(c)}
                    style={{backgroundColor: c}}
                    key={c}
                />)
            }
        </div>
    </div>
}

function RgbSpectrumControls(props: { light: TradfriLight }) {
    const router = useRouter();
    const handleClick = (c: string) => setLightColor(props.light.id, c).then(router.refresh)

    if (props.light.spectrum !== 'rgb') {
        return null
    }

    return <div className={styles.controlContainer}>
        <label>RGB</label>
        <Grid>
        {
            config.tradfri.colors.rgb.map(c => <Button
                onClick={() => handleClick(c)}
                style={{backgroundColor: c}}
                key={c}
            />)
        }
        </Grid>

    </div>
}

export function LightButton(props: { light: TradfriLight }) {
    const modalId = `light-${props.light.id}`
    const styles = props.light.brightness ? {
        backgroundColor: props.light.color,
        color: `contrast-color(${props.light.color})`
    } : null

    return <>
        <Button
            command="show-modal"
            commandFor={modalId}
            icon="lightbulb_2"
            label={props.light.name}
            isActive={props.light.brightness > 0}
            style={styles}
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