import {Icon} from "@/components/icon/icon";
import styles from "./loading.module.css"

export default async function LoadingPage() {
    return <div className={styles.loadingLayout}>
        <Icon icon="progress_activity" className={styles.spinner}/>
        <span>Fumbling…</span>
    </div>
}