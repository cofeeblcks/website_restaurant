export function BrandLogo({
  className = '',
  name = 'Chancho y Parrilla',
  slogan = 'Cerdo al cilindro, Angus y tradición',
  logo = null,
}: {
  className?: string
  name?: string | null
  slogan?: string | null
  logo?: string | null
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      {logo ? (
        <img
          src={logo}
          alt={name ?? 'Logo'}
          className="h-auto w-full drop-shadow-2xl"
        />
      ) : <div className="mt-2 w-full max-w-[220px] rounded-sm bg-brand px-3 py-2 text-center shadow-lg">
            <p className="font-display text-lg leading-none tracking-wide text-white md:text-xl">
              {(name ?? 'Chancho y Parrilla').toUpperCase()}
            </p>
            <p className="mt-1 text-[10px] font-medium leading-tight text-white/90 md:text-xs">
              {slogan ?? 'Cerdo al cilindro, Angus y tradición'}
            </p>
          </div>
        }
    </div>
  )
}
