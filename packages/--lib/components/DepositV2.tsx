'use client';

import useData from '../hooks/useData';
import InputExecute from './InputExecute';
import abis from '../abis';
import {TEnv} from '../tools/envType';

export default function DepositV2({env, className}: {env: TEnv; className?: string}) {
	const {data} = useData(env);
	return (
		<InputExecute
			className={className}
			env={env}
			task={{
				verb: 'deposit',
				token: data.locker,
				needsApproval: true,
				parameters: {
					address: env.lockerTokenVault,
					abi: abis.VaultV2,
					functionName: 'deposit',
					args: (amount: bigint) => [amount]
				}
			}}
		/>
	);
}
