// export const getJokes = async ()=> {
//     const res = await fetch(`${process.env.API_URL}api/jokes`)
//     console.log('data fetched',res.json)
//     return res.json
// }

export const getJokes = async()=> {
  const res = await fetch(`http://localhost:4000/api/jokes`, {
    cache: "no-store",
  });
  

  if (!res.ok) {
    throw new Error("Failed to fetch jokes");
  }

  const data = await res.json();
  console.log('jokes data', data)
  return data;
}