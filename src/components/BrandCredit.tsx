import { brand } from '../brand'

// The small line at the bottom of the sidebar and the sign-in page.
const BrandCredit = ({ companyName }: { companyName?: string | null }) => (
  <>
    © {new Date().getFullYear()} {companyName || brand.companyName}
    {brand.credit.text && (
      <>
        {' | '}
        {brand.credit.url ? (
          <a href={brand.credit.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {brand.credit.text}
          </a>
        ) : (
          brand.credit.text
        )}
      </>
    )}
  </>
)

export default BrandCredit
