import {PropsWithChildren} from "react";
import styles from "./buttons.module.css"
import {Grid, List} from "@/components/layout/layouts";
import {cns} from "@/utils/cns";

interface ButtonGroupProps {
    label?: string,
    connected?: boolean,

}
export function ButtonGroup(props: PropsWithChildren<ButtonGroupProps>) {
    return <List>
        {props.label && <label>{props.label}</label>}
        <div className={cns(styles.buttonGroup, [styles.connected, !!props.connected])}>{props.children}</div>
    </List>
}