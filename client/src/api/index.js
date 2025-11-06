const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export async function api(path, method='GET', body, token){
  const res = await fetch(API + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': 'Bearer ' + token } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  })
  if(!res.ok){
    const t = await res.json().catch(()=>({message: res.statusText}))
    throw new Error(t.message || 'Request failed')
  }
  return res.json()
}
