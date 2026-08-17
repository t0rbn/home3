import {PropsWithChildren} from "react";
import {IconButton} from "@/components/buttons/buttons";
import styles from "./modal-bottom-sheet.module.css"
import {List} from "@/components/layout/layouts";

interface ModalBottomSheetProps {
    id: string
}

export function ModalBottomSheet(props: PropsWithChildren<ModalBottomSheetProps>) {
    return <dialog id={props.id} className={styles.modal} closedby="any">
        <List bigSpace>
            <IconButton icon="drag_handle" ariaLabel="Close" command="close" commandFor={props.id} className={styles.dragButton}/>
            {props.children}
        </List>

    </dialog>
}
