import { useEffect, useMemo, useState } from 'react'
import { BrowserProvider, Contract, JsonRpcSigner } from 'ethers'
import { abi as votingAbi } from '../voting_abi'

const VOTING_ADDRESS = import.meta.env.VITE_VOTING_ADDRESS as string
const CHAIN_ID = Number(import.meta.env.VITE_CHAIN_ID || '31337')

type Proposal = {
  id: number
  description: string
  votes: bigint
}

export function App() {
  const [provider, setProvider] = useState<BrowserProvider | null>(null)
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null)
  const [account, setAccount] = useState<string>('')
  const [proposals, setProposals] = useState<Proposal[]>([])
  const [newProposal, setNewProposal] = useState<string>('')
  const [isOwner, setIsOwner] = useState<boolean>(false)

  const contract = useMemo(() => {
    if (!provider || !VOTING_ADDRESS) return null
    return new Contract(VOTING_ADDRESS, votingAbi, signer ?? provider) as unknown as {
      owner: () => Promise<string>
      numProposals: () => Promise<bigint>
      getProposal: (id: number) => Promise<[string, bigint]>
      createProposal: (description: string) => Promise<any>
      vote: (id: number) => Promise<any>
    }
  }, [provider, signer])

  useEffect(() => {
    if (typeof window.ethereum === 'undefined') return
    const nextProvider = new BrowserProvider(window.ethereum)
    setProvider(nextProvider)
  }, [])

  async function connect() {
    if (!provider) return
    await provider.send('eth_requestAccounts', [])
    const network = await provider.getNetwork()
    if (Number(network.chainId) !== CHAIN_ID) {
      alert(`Please switch to chain id ${CHAIN_ID}`)
      return
    }
    const s = await provider.getSigner()
    setSigner(s)
    setAccount(await s.getAddress())
  }

  async function refresh() {
    if (!contract) return
    const count: bigint = await contract.numProposals()
    const items: Proposal[] = []
    for (let i = 0; i < Number(count); i++) {
      const [description, votes] = await contract.getProposal(i)
      items.push({ id: i, description, votes })
    }
    setProposals(items)
    // owner
    const owner: string = await contract.owner()
    if (account && owner && account.toLowerCase() === owner.toLowerCase()) setIsOwner(true)
    else setIsOwner(false)
  }

  useEffect(() => {
    refresh()
  }, [contract, account])

  async function createProposal() {
    if (!contract || !signer) return
    const tx = await (contract as any).createProposal(newProposal)
    await tx.wait()
    setNewProposal('')
    await refresh()
  }

  async function vote(id: number) {
    if (!contract || !signer) return
    const tx = await (contract as any).vote(id)
    await tx.wait()
    await refresh()
  }

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: 16, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h1>Voting dApp</h1>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {account ? <span>Connected: {account.slice(0, 6)}...{account.slice(-4)}</span> : <button onClick={connect}>Connect Wallet</button>}
      </div>

      <hr style={{ margin: '20px 0' }} />

      {isOwner && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <input
            placeholder="New proposal description"
            value={newProposal}
            onChange={(e) => setNewProposal(e.target.value)}
            style={{ flex: 1, padding: 8 }}
          />
          <button disabled={!newProposal.trim()} onClick={createProposal}>Create</button>
        </div>
      )}

      <h2>Proposals</h2>
      {proposals.length === 0 && <div>No proposals yet.</div>}
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
        {proposals.map((p) => (
          <li key={p.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600 }}>{p.description}</div>
              <div style={{ color: '#666' }}>Votes: {p.votes.toString()}</div>
            </div>
            {account && <button onClick={() => vote(p.id)}>Vote</button>}
          </li>
        ))}
      </ul>
    </div>
  )
}

