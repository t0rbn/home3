"use client";

import {MouseEvent, PropsWithChildren} from "react";
import styles from "./modal-bottom-sheet.module.css"
import {List} from "@/components/layout/layouts";
import {Button} from "@/components/buttons/buttons";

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
        <Button icon="close" command="close" commandFor={props.id} className={styles.closeButton}/>
        <main>
            <List bigSpace>
                {props.children}
            </List>
        </main>


    </dialog>
}
