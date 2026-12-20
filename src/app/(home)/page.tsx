import {Grid, List} from "@/components/layout/layouts";
import {connection} from "next/server";
import {getGroups, getScenes} from "@/app/tradfri-service";
import {SceneButton} from "@/app/(home)/(scenes)/scene-button";
import {DeviceButton} from "@/app/(home)/(devices)/devices";

export default async function MainPage() {
    await connection()
    const scenes = await getScenes();
    const groups = await getGroups();

    return <List bigSpace>
        <List>
            <h1>Scenes</h1>
            <Grid>
                {scenes.map(s => <SceneButton scene={s} key={s.id}/>)}
            </Grid>
        </List>

        {groups.map(g => <List key={g.id}>
            <h1>{g.name}</h1>
            <Grid>
                {g.devices.map(d => <DeviceButton device={d} key={d.id} />)}
            </Grid>
        </List>)}

    </List>
}

export const instant = false