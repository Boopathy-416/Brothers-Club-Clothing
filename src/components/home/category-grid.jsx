import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Container, Eyebrow } from '../site/section'
import { CATEGORIES } from '../../lib/site'

function getUpdateLabel(updatedAt) {
  if (!updatedAt) return null

  const date = new Date(updatedAt)
  const now = new Date()

  if (Number.isNaN(date.getTime()) || date > now) return null

  const month = date.toLocaleString('en-US', {
    month: 'long',
  })

  const isCurrentMonth =
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()

  return isCurrentMonth
    ? `Updated this ${month}`
    : `Updated ${month} ${date.getFullYear()}`
}

function ActiveBadge({ updatedAt, index }) {
  const reduceMotion = useReducedMotion()
  const label = getUpdateLabel(updatedAt)

  if (!label) return null

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
        scale: 0.9,
        filter: 'blur(4px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      }}
      viewport={{
        once: false,
        amount: 0.2,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        pointer-events-none
        absolute bottom-2 left-2 z-10
        inline-flex items-center gap-1.5
        rounded-full
        border border-emerald-300/30
        bg-emerald-950/90
        px-2.5 py-1.5
        text-[9px] font-medium
        tracking-tight text-emerald-50
        shadow-lg shadow-black/15
        backdrop-blur-md
        sm:bottom-4 sm:left-4
        sm:gap-2 sm:px-3.5 sm:py-2
        sm:text-xs
      "
    >
      {/* Animated active indicator */}
      <span className="relative flex size-2 shrink-0">
        {!reduceMotion && (
          <motion.span
            animate={{
              scale: [1, 2.4],
              opacity: [0.7, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="
              absolute inset-0
              rounded-full bg-emerald-400
            "
          />
        )}

        <span
          className="
            relative inline-flex size-2
            rounded-full bg-emerald-400
            shadow-[0_0_8px_rgba(52,211,153,0.8)]
          "
        />
      </span>

      <span>{label}</span>
    </motion.div>
  )
}

export function CategoryGrid() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="flex flex-col gap-10">

        {/* Section heading */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <Eyebrow>Collections</Eyebrow>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Shop by category
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Four core categories, each available across multiple
            colours and a full size run — ready for bulk orders.
          </p>
        </div>

        {/* Category grid */}
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {CATEGORIES.map((c, index) => (
            <li key={c.slug}>
              <Link
                to={`/collections/${c.slug}`}
                className="group flex flex-col gap-4"
              >
                {/* Product image */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className="
                      absolute inset-0
                      h-full w-full object-cover
                      transition-transform duration-500
                      group-hover:scale-[1.04]
                    "
                  />

                  {/* Animated update badge */}
                  <ActiveBadge
                    updatedAt={c.updatedAt}
                    index={index}
                  />
                </div>

                {/* Category information */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight md:text-lg">
                      {c.name}
                    </h3>

                    <p className="mt-1 hidden text-sm leading-relaxed text-muted-foreground md:block">
                      {c.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="
                      mt-1 size-5 shrink-0
                      transition-transform
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                    aria-hidden
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}









// import { Link } from 'react-router-dom'
// import { ArrowUpRight } from 'lucide-react'
// import { Container, Eyebrow } from '../site/section'
// import { CATEGORIES } from '../../lib/site'

// export function CategoryGrid() {
//   return (
//     <section className="py-20 lg:py-28">
//       <Container className="flex flex-col gap-10">
//         <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
//           <div className="flex flex-col gap-3">
//             <Eyebrow>Collections</Eyebrow>
//             <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
//               Shop by category
//             </h2>
//           </div>

//           <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
//             Four core categories, each available across multiple colours and a full size run — ready for bulk orders.
//           </p>
//         </div>

//         <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
//           {CATEGORIES.map((c) => (
//             <li key={c.slug}>
//               <Link
//                 to={`/collections/${c.slug}`}
//                 className="group flex flex-col gap-4"
//               >
//                 <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
//                   <img
//                     src={c.image}
//                     alt={c.name}
//                     className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
//                   />
//                 </div>

//                 <div className="flex items-start justify-between gap-2">
//                   <div>
//                     <h3 className="text-base font-semibold tracking-tight md:text-lg">
//                       {c.name}
//                     </h3>

//                     <p className="mt-1 hidden text-sm leading-relaxed text-muted-foreground md:block">
//                       {c.description}
//                     </p>
//                   </div>

//                   <ArrowUpRight
//                     className="mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                     aria-hidden
//                   />
//                 </div>
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </Container>
//     </section>
//   )
// }