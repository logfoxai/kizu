import glob from 'tiny-glob';

export async function getSpecFiles(arg: string) {

    try {

        return await glob(arg);

    } catch (err) {

        if (isEnoent(err)) {

            throw new Error(`No spec files matched '${arg}'. Check that the path exists.`);

        }

        throw err;

    }

}

function isEnoent(err: unknown): boolean {

    return !!err && typeof err === 'object' && 'code' in err && err.code === 'ENOENT';

}
