export const singleProduct =async (id)=>{
    const res =await fetch(`https://shokher-bazar.vercel.app/products/${id}`,{
        cache:'no-store'
    })
    console.log(res.json,id);
    return res.json()
}