import {PropsWithChildren} from "react";
import {Grid, List} from "@/components/layout/layouts";
import styles from "./buttons.module.css"
import {cns} from "@/utils/cns";

interface ButtonGroupProps {
    label?: string,
    connected?: boolean,

}

export function ButtonGroup(props: PropsWithChildren<ButtonGroupProps>) {
    return <List>
        {props.label && <label>{props.label}</label>}
        <div className={cns(styles.buttonGroup, props.connected ? styles.connected : null)}>{props.children}</div>
    </List>
}