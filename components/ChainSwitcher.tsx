import { useSwitchChain, useChainId } from 'wagmi'
import { celo, celoSepolia } from '../lib/chains'

export default function ChainSwitcher() {
  const chainId = useChainId()
  const { switchChain, isPending } = useSwitchChain()
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button
        onClick={() => switchChain({ chainId: celo.id })}
        disabled={isPending || chainId === celo.id}
      >Celo</button>
      <button
        onClick={() => switchChain({ chainId: celoSepolia.id })}
        disabled={isPending || chainId === celoSepolia.id}
      >Celo Sepolia</button>
    </div>
  )
}
