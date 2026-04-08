import { lazy } from 'react'
import * as IFRoutes from '../../domain/models/IRouteObject'

const RpSctmhPage = lazy(() => import('../../views/report-2/rp-so-chi-tiet-mua-hang'))
const RpSctmhDetailPage = lazy(() => import('../../views/report/rp-so-chi-tiet-mua-hang/detail'))
const RpThmhtmhvnccPage = lazy(() => import('../../views/report-2/rp-thmhtmhvncc'))
const RpThmhtmhvnccDetailPage = lazy(() => import('../../views/report/rp-thmhtmhvncc/detail'))
const RpThmhtmhPage = lazy(() => import('../../views/report-2/rp-thmhtmh'))
const RpThmhtmhDetailPage = lazy(() => import('../../views/report/rp-thmhtmh/detail'))
const RpThmhtnccPage = lazy(() => import('../../views/report-2/rp-thmhtncc'))
const RpThmhtnccDetailPage = lazy(() => import('../../views/report/rp-thmhtncc/detail'))
const RpThmhtmhvnvPage = lazy(() => import('../../views/report-2/rp-thmhtmhvnv'))
const RpThmhtmhvnvDetailPage = lazy(() => import('../../views/report/rp-thmhtmhvnv/detail'))
const RpMhtldPage = lazy(() => import('../../views/report-2/rp-theo-loai-don-mua'))
const RpMhtldDetailPage = lazy(() => import('../../views/report/rp-theo-loai-don-mua/detail'))
const RpTDTDTTDHPage = lazy(() => import('../../views/report-2/rp-tdtdttdh'))
const RpTDTDTTDHDetailPage = lazy(() => import('../../views/report/rp-tdtdttdh/detail'))
const RpTHTHDMHPage = lazy(() => import('../../views/report-2/rp-ththdmh'))
const RpTHTHDMHDetailPage = lazy(() => import('../../views/report/rp-ththdmh/detail'))
const RpTHTHHDMPage = lazy(() => import('../../views/report-2/rp-ththhdm'))
const RpTHTHHDMDetailPage = lazy(() => import('../../views/report/rp-ththhdm/detail'))
const RpTHDNTUTDPage = lazy(() => import('../../views/report-2/rp-thdntutd'))
const RpTHDNTUTDDetailPage = lazy(() => import('../../views/report/rp-thdntutd/detail'))
const RpTDMHPage = lazy(() => import('../../views/report-2/rp-tien-do-mua-hang'))
const RpTDMHDetailPage = lazy(() => import('../../views/report/rp-tien-do-mua-hang/detail'))
const RpTDDMHPage = lazy(() => import('../../views/report-2/rp-theo-doi-don-mua-hang'))
const RpTDDMHDetailPage = lazy(() => import('../../views/report/rp-theo-doi-don-mua-hang/detail'))
const RpTDTTTTGPage = lazy(() => import('../../views/report-2/rp-tdttttg'))
const RpThongKePDPage = lazy(() => import('../../views/report-2/rp-thong-ke-phe-duyet'))

// Báo cáo ASG
const RpNCCTNVTPage = lazy(() => import('../../views/report-asg/rp-ncctnvt'))
const RpCTMHTNVTHHPage = lazy(() => import('../../views/report-asg/rp-ctmhtnvthh'))
const RpCTMHTMHPage = lazy(() => import('../../views/report-asg/rp-ctmhtmh'))
const RpCTMHTLVPage = lazy(() => import('../../views/report-asg/rp-ctmhtlv'))
const RpTheoLinhVucPage = lazy(() => import('../../views/report-asg/rp-theo-linh-vuc'))
const RpCTMHTNPage = lazy(() => import('../../views/report-asg/rp-ctmhtn'))
const RpChiPhiDonHangPage = lazy(() => import('../../views/report-asg/rp-chi-phi-don-hang'))
const RpHangNGPage = lazy(() => import('../../views/report-asg/rp-hang-ng'))

const ReportRoutes:IFRoutes.RouteObject[] = [
  {
    path: '/report/rp-tkpd',
    element: <RpThongKePDPage />
  },
  {
    path: '/report/rp-tdttttg',
    element: <RpTDTTTTGPage />
  },
  {
    path: '/report/rp-bctddmh',
    element: <RpTDDMHPage />
  },
  {
    path: '/report/rp-bctddmh/:id',
    element: <RpTDDMHDetailPage />
  },
  {
    path: '/report/rp-bctdmh',
    element: <RpTDMHPage />
  },
  {
    path: '/report/rp-bctdmh/:id',
    element: <RpTDMHDetailPage />
  },
  {
    path: '/report/rp-sctmh',
    element: <RpSctmhPage />
  },
  {
    path: '/report/rp-sctmh/:id',
    element: <RpSctmhDetailPage />
  },
  {
    path: '/report/rp-thmhtmhvncc',
    element: <RpThmhtmhvnccPage />
  },
  {
    path: '/report/rp-thmhtmhvncc/:id',
    element: <RpThmhtmhvnccDetailPage />
  },
  {
    path: '/report/rp-thmhtmh',
    element: <RpThmhtmhPage />
  },
  {
    path: '/report/rp-thmhtmh/:id',
    element: <RpThmhtmhDetailPage />
  },
  {
    path: '/report/rp-thmhtncc',
    element: <RpThmhtnccPage />
  },
  {
    path: '/report/rp-thmhtncc/:id',
    element: <RpThmhtnccDetailPage />
  },
  {
    path: '/report/rp-thmutnvmh',
    element: <RpThmhtmhvnvPage />
  },
  {
    path: '/report/rp-thmutnvmh/:id',
    element: <RpThmhtmhvnvDetailPage />
  },
  {
    path: '/report/rp-bctldm',
    element: <RpMhtldPage />
  },
  {
    path: '/report/rp-bctldm/:id',
    element: <RpMhtldDetailPage />
  },
  {
    path: '/report/rp-tdtdttdh',
    element: <RpTDTDTTDHPage />
  },
  {
    path: '/report/rp-tdtdttdh/:id',
    element: <RpTDTDTTDHDetailPage />
  },
  {
    path: '/report/rp-ththdmh',
    element: <RpTHTHDMHPage />
  },
  {
    path: '/report/rp-ththdmh/:id',
    element: <RpTHTHDMHDetailPage />
  },
  {
    path: '/report/rp-ththhdm',
    element: <RpTHTHHDMPage />
  },
  {
    path: '/report/rp-ththhdm/:id',
    element: <RpTHTHHDMDetailPage />
  },
  {
    path: '/report/rp-thdntutd',
    element: <RpTHDNTUTDPage />
  },
  {
    path: '/report/rp-thdntutd/:id',
    element: <RpTHDNTUTDDetailPage />
  },
  {
    path: '/report/rp-ncctnvt',
    element: <RpNCCTNVTPage />
  },
  {
    path: '/report/rp-ctmhtnvthh',
    element: <RpCTMHTNVTHHPage />
  },
  {
    path: '/report/rp-ctmhtmh',
    element: <RpCTMHTMHPage />
  },
  {
    path: '/report/rp-ctmhtlv',
    element: <RpCTMHTLVPage />
  },
  {
    path: '/report/rp-theo-linh-vuc',
    element: <RpTheoLinhVucPage />
  },
  {
    path: '/report/rp-ctmhtn',
    element: <RpCTMHTNPage />
  },
  {
    path: '/report/rp-chi-phi-don-hang',
    element: <RpChiPhiDonHangPage />
  },
  {
    path: '/report/rp-hang-ng',
    element: <RpHangNGPage />
  }
]

export default ReportRoutes
