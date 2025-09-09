import Image from '@tiptap/extension-image'

export const ImageNodeDocTemplateGenerator = Image.extend({
    addAttributes() {
        return {
            ...this.parent?.(),
            align: {
                default: 'left',
                parseHTML: element => {
                    const style = element.getAttribute('style') || ''
                    if (style.includes('margin-left: auto') && style.includes('margin-right: auto')) return 'center'
                    if (style.includes('margin-left: auto')) return 'right'
                    return 'left'
                },
                renderHTML: attributes => {
                    switch (attributes.align) {
                        case 'center':
                            return {
                                style: 'display: block; margin-left: auto; margin-right: auto;',
                            }
                        case 'right':
                            return {
                                style: 'display: block; margin-left: auto;',
                            }
                        default:
                            return {
                                style: 'display: block;',
                            }
                    }
                },
            },
        }
    },
})