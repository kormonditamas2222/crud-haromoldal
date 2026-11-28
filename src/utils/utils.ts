import type { Konyv } from "../types/Konyv";

export async function handleAllapotValtozas(konyv: Konyv, setTrigger: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
        const response = await fetch(`http://localhost:3000/konyvek/${konyv.id}`, {
            "method": "PATCH",
            "headers": {
                "Content-Type": "application/json"
            },
            "body": JSON.stringify({ keszleten: !konyv.keszleten })
        })
        if (!response.ok) {
            throw new Error("Hiba a készlet állapotának változtatásánál")
        }
        setTrigger(elozo => !elozo)
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error)
        }
    }
}

export async function handleFelvetel(formData: FormData, setTrigger: React.Dispatch<React.SetStateAction<boolean>>) {
    const cim = formData.get('cim');
    const ar = formData.get('ar');
    const keszleten = formData.get('keszleten');
    const kiadas_datuma = formData.get('kiadas_datuma');
    const szerzo = formData.get('szerzo');
    const mufaj = formData.get('mufaj')
    if (cim == null || ar == null || keszleten == null || kiadas_datuma == null || szerzo == null || mufaj == null) {
        alert("Töltsön ki minden mezőt az űrlapon!")
        return;
    }
    else {
        // console.log(cim, ar, keszleten, kiadas_datuma, szerzo, mufaj)
        const ujKonyv = {
            cim: cim.toString(),
            ar: parseInt(ar.toString()),
            kiadas_datuma: new Date(kiadas_datuma.toString().split("T")[0]),
            keszleten: keszleten.toString() == "igen" ? true : false,
            szerzo: szerzo.toString(),
            mufaj: mufaj.toString()
        }
        try {
            const response = await fetch(`http://localhost:3000/konyvek`, {
                "method": "POST",
                "headers": {
                    "Content-Type": "application/json"
                },
                "body": JSON.stringify(ujKonyv)
            })
            if (!response.ok) {
                throw new Error("Hiba az új könyv felvételénél")
            }
            setTrigger(elozo => !elozo)
        }
        catch (error) {
            if (error instanceof Error) {
                console.error(error)
            }
        }
    }
}

export async function handleArCsokkentes(konyv: Konyv, setTrigger: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
        const response = await fetch(`http://localhost:3000/konyvek/${konyv.id}`, {
            "method": "PATCH",
            "headers": {
                "Content-Type": "application/json"
            },
            "body": JSON.stringify({ ar: konyv.ar - 500 < 2000 ? 2000 : konyv.ar - 500 })
        })
        if (!response.ok) {
            throw new Error("Hiba a készlet állapotának változtatásánál")
        }
        setTrigger(elozo => !elozo)
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error)
        }
    }
}

export async function handleArNoveles(konyv: Konyv, setTrigger: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
        const response = await fetch(`http://localhost:3000/konyvek/${konyv.id}`, {
            "method": "PATCH",
            "headers": {
                "Content-Type": "application/json"
            },
            "body": JSON.stringify({ ar: konyv.ar + 500 })
        })
        if (!response.ok) {
            throw new Error("Hiba a készlet állapotának változtatásánál")
        }
        setTrigger(elozo => !elozo)
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error)
        }
    }
}
export async function handleTorles(konyv: Konyv, setTrigger: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
        const response = await fetch(`http://localhost:3000/konyvek/${konyv.id}`, {
            "method": "DELETE"
        })
        if (!response.ok) {
            throw new Error("Hiba könyv törlésénél")
        }
        setTrigger(elozo => !elozo)
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error)
        }
    }
}
