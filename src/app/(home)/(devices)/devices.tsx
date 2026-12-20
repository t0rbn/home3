import {TradfriDevice, TradfriGroup} from "@/types/tradfri";
import {LightButton} from "@/app/(home)/(devices)/light";
import {PlugButton} from "@/app/(home)/(devices)/plug";
import {List} from "@/components/layout/layouts";
import styles from "../page.module.css"

export function DeviceButton(props: { device: TradfriDevice }) {
    if (props.device.type === 'light') {
        return <LightButton light={props.device}/>
    }

    if (props.device.type === 'plug') {
        return <PlugButton plug={props.device}/>
    }

    throw new Error('Unsupported device type')
}