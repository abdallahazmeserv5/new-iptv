import payload from 'payload'
import config from '../payload.config'

const resetUsers = async () => {
  await payload.init({ config })

  await payload.delete({
    collection: 'users',
    where: {}, // deletes everything
  })

  console.log('✅ All users deleted')
  process.exit(0)
}

resetUsers()
