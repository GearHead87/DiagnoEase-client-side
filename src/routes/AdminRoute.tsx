import { Navigate } from '@/lib/navigation'
import PropTypes from 'prop-types'
import useRole from '../hooks/UseRole'
import LoadingSpinner from '../components/Shared/LoadingSpinner'

const AdminRoute = ({ children }) => {
  const {role, isLoading} = useRole()

  if (isLoading) return <LoadingSpinner />
  if (role === 'admin') return children
  return <Navigate to='/dashboard' />
}

export default AdminRoute

AdminRoute.propTypes = {
  children: PropTypes.element,
}