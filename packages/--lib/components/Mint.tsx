'use client';

import useData from '../hooks/useData';
import InputExecute from '../components/InputExecute';
import abis from '../abis';
import {TEnv} from '../tools/envType';

export default function Mint({env, className}: {env: TEnv; className?: string}) {
	const {data} = useData(env);
	const isYb = env.baseTokenName === 'YB';

	return (
		<InputExecute
			className={className}
			env={env}
			task={{
				verb: 'mint',
				token: data.asset,
				needsApproval: true,
				parameters: {
					address: env.lockerToken,
					abi: isYb ? abis.yYB : abis.yPrisma,
					functionName: 'mint',
					args: (amount: bigint) => [amount, data.account]
				}
			}}
		/>
	);
}
