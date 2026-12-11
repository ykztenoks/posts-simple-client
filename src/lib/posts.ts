// import axios from "axios"
// const server_url = import.meta.env.SERVER_URL

// interface Post {
//   id: string
//   title: string
//   post: string
//   owner: {
//     name: string
//     age?: number
//     email: string
//     id: string
//   }
// }

// async function getPosts(): Promise<Post[]> {
//   try {
//     const response = await axios.get(`${server_url}/posts`)
//     if (response.data) return response.data
//   } catch (error) {
//     console.log(error)
//   }
// }

// async function createPosts(post: Post): Promise<Post> {
//   try {
//     const response = await axios.post(`${server_url}/users`, post)

//     return response.data
//   } catch (error) {
//     console.log(error)
//   }
// }

// export { getPosts, createPosts }
