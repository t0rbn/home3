"use client";

import styles from "./buttons.module.css"
import {cns} from "@/utils/cns";
import {Icon} from "@/components/icon/icon";

export type ButtonProps = {
    className?: string
    style?: any,
    isActive?: boolean,
    icon?: string,
    label?: string,

    onClick?: () => void;
    command?: string,
    commandFor?: string,
}

export function Button(props: ButtonProps) {
    const displayText = () => {
        if (props.label) {
            return props.label;
        }
        if (!props.icon) {
            return <>&nbsp;</>
        }
        return null
    }
    return <button
        onClick={props.onClick}
        command={props.command}
        commandfor={props.commandFor}
        className={cns(styles.button, [styles.active, !!props.isActive], props.className)}
        style={props.style}
    >
        <label>{displayText()}</label>
        {props.icon ? <Icon className={styles.icon} icon={props.icon}/> : null}
    </button>
}


interface ImageButtonProps {
    image: string,
}

export function ImageButton(props: ButtonProps & ImageButtonProps) {
    return <Button
        onClick={props.onClick}
        command={props.command}
        commandFor={props.commandFor}
        label={props.label}
        className={cns(styles.imageButton, props.className)}
        style={{...props.style, '--image-bg': `url("${props.image}")`}}
    />

}

