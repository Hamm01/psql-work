import { Client } from 'pg'

export async function getClient() {
  const client = new Client(
    'postgres://whltzfrs:Xh1Jx8RJUNzEO56SRPPDDz4ZFrfFbLMf@rajje.db.elephantsql.com/whltzfrs'
  )
  await client.connect()
  console.log(typeof client)
  return client
}
