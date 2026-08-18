import {TradfriDevice, TradfriGroup, TradfriLight, TradfriPlug} from "@/types/tradfri";
import {LightButton} from "@/app/(devices)/light";
import {PlugButton} from "@/app/(devices)/plug";
import {List} from "@/components/layout/layouts";
import styles from "../page.module.css"

function DeviceButton(props: { device: TradfriDevice }) {
    if (props.device.type === 'light') {
        return <LightButton light={props.device}/>
    }

    if (props.device.type === 'plug') {
        return <PlugButton plug={props.device}/>
    }

    throw new Error('Unsupported device type')
}

export function Devices(props: {groups: Array<TradfriGroup>}) {
    return <List bigSpace>
        {
            props.groups
                .sort((a,b) => b.devices.length - a.devices.length)
                .map(group => <List key={group.id}>
                    <h1>{group.name}</h1>
                    <List className={styles.deviceList}>
                        {group.devices.map(d => <DeviceButton device={d} key={d.id} />)}
                    </List>
                </List>)
        }
    </List>
}