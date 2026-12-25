import styles from "./layout.module.css"
import globals from "../globals.module.css"

import {cns} from "@/utils/cns";
import {PropsWithChildren} from "react";
import {AVAILABLE_ICONS} from "@/components/icon/icon.config";

export const metadata = {
    title: 'home3'
}

export default function RootLayout(props: PropsWithChildren) {
    return <html lang="en" className={cns(styles.root, globals.root)}>
    <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;1,100;1,200;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet" />
        <link
            rel="stylesheet"
            href={`https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=${[...AVAILABLE_ICONS].sort().join(',')}&display=block`}
        />
    </head>
    <body>
    {props.children}
    </body>
    </html>
}
