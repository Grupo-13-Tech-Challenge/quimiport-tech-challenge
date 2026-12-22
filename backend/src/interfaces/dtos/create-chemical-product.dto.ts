import { ProductStatus } from '@/domain/enums/product-status.enum'
import { z } from 'zod'

export const createChemicalProductBodySchema = z
  .object({
    name: z.string().trim().min(1, { message: 'Name is required' }),
    description: z.string(),
    chemicalFormula: z.string(),
    onuNumber: z.string(),
    riskClass: z.string().trim().min(1, { message: 'Risk class is required' }),
    compatibilityGroup: z.string(),
    productStatus: z
      .enum(ProductStatus, {
        message: 'Product status must be ACTIVE or INACTIVE',
      })
      .default(ProductStatus.ACTIVE)
      .refine((status) => status === ProductStatus.ACTIVE, {
        message: 'Chemical product must be created with status ACTIVE',
      }),
  })
  .meta({
    examples: [
      {
        name: 'Metanol',
        description:
          'Álcool tóxico e inflamável utilizado como solvente e matéria-prima na produção de formaldeído e combustíveis.',
        chemicalFormula: 'CH3OH',
        onuNumber: '1230',
        riskClass: '3',
        compatibilityGroup: 'Álcoois inflamáveis',
        productStatus: ProductStatus.ACTIVE,
      },
    ],
  })

export type CreateChemicalProductDTO = z.infer<
  typeof createChemicalProductBodySchema
>
