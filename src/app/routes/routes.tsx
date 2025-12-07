import { lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

const Search = lazy(() => import('../../pages/search/search'))

export function AppRoutes() {
	return (
		<Routes>
			<Route path="/" element={<Search />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	)
}
