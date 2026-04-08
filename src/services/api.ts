const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getReceitas() {
    const response = await fetch(`${API_URL}/receitas`)
    return response.json();
}

export async function criarReceita(data: any) {
    const response = await fetch (`${API_URL}/receitas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return response.json();
}