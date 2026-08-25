"use client";

import {MouseEvent, PropsWithChildren} from "react";
import {IconButton} from "@/components/buttons/buttons";
import styles from "./modal-bottom-sheet.module.css"
import {List} from "@/components/layout/layouts";

interface ModalBottomSheetProps {
    id: string
}

export function ModalBottomSheet(props: PropsWithChildren<ModalBottomSheetProps>) {
    const handleClose = (e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) {
            e.currentTarget.close()
        }
    }

    return <dialog
        id={props.id}
        className={styles.modal}
        closedby="closerequest"
        onClick={handleClose}
    >
        <List bigSpace>
            <IconButton icon="drag_handle" ariaLabel="Close" command="close" commandFor={props.id} className={styles.dragButton}/>
            {props.children}
        </List>
    </dialog>
}
