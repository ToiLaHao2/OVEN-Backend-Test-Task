import { Request, Response } from 'express';
import { sourceService } from '../services/sourceService';

export const sourceController = {
    // API to list sources and show to SSR UI
    async list(req: Request, res: Response) {
        try {
            const sources = await sourceService.listSources();
            res.render('sources/index', { title: 'Webhook Sources', sources });
        } catch (error) {
            res.status(500).send('Error listing sources');
        }
    },

    // API to show create form and create source
    getCreateForm(req: Request, res: Response) {
        res.render('sources/create', { title: 'New Source', error: null, newSource: null });
    },

    // API to create source and show to SSR UI
    async create(req: Request, res: Response) {
        try {
            const { name } = req.body;
            if (!name) throw new Error('Name is required');

            const source = await sourceService.createSource(name);

            // Render create page again but with success info to show the secret
            res.render('sources/create', {
                title: 'New Source',
                error: null,
                newSource: source,
                host: req.get('host')
            });
        } catch (error: any) {
            // Prisma unique constraint error code
            if (error.code === 'P2002') {
                return res.render('sources/create', { title: 'New Source', error: 'Source name already exists', newSource: null });
            }
            res.render('sources/create', { title: 'New Source', error: error.message, newSource: null });
        }
    }
};
