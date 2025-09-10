const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function GETRecord(id) {
    const res = await fetch(`${apiUrl}/Record/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
    });

    console.log(res.json());

    if (!res.ok) return res.text ?? "Something went wrong";

    return res.text;
}