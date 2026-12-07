import { RJSFSchema, UiSchema } from '@rjsf/utils';
import { getFilteredUISchema } from './utils';

// sampleSchema includes 3 fields, among which "profile" is intentionally unset in sampleUISchema below
const sampleSchema: RJSFSchema = {
  type: 'object',
  properties: {
    spec: {
      type: 'object',
      properties: {
        deploymentModel: {
          default: 'Service',
          type: 'string'
        },
        processor: {
          properties: {
            addZone: {
              type: 'boolean'
            }
          }
        },
        profile: {
          default: 'Service',
          type: 'string'
        }
      }
    }
  }
};

// sampleUISchema includes deploymentModel and addZone but misses profile
const sampleUISchema: UiSchema = {
  spec: {
    deploymentModel: {
      'ui:title': 'Deployment model'
    },
    processor: {
      'ui:title': 'Processor configuration',
      addZone: {
        'ui:title': 'Availability zones'
      },
      'ui:order': ['addZone', '*']
    },
    'ui:order': ['deploymentModel', 'processor', '*']
  },
  'ui:order': ['metadata', 'spec', '*']
};

describe('getFilteredUISchema', () => {
  it('shows only deploymentModel', () => {
    const filtered = getFilteredUISchema(sampleUISchema, sampleSchema, ['spec.deploymentModel']);
    expect(filtered.spec.deploymentModel).not.toHaveProperty('ui:widget', 'hidden');

    // Hidden fields
    expect(filtered.spec.processor).toHaveProperty('ui:widget', 'hidden');
    expect(filtered.spec.processor.addZone).toHaveProperty('ui:widget', 'hidden');
    expect(filtered.spec.profile).toHaveProperty('ui:widget', 'hidden');
  });

  it('shows both fields in path', () => {
    const filtered = getFilteredUISchema(sampleUISchema, sampleSchema, [
      'spec.deploymentModel',
      'spec.processor.addZone'
    ]);
    expect(filtered.spec.deploymentModel).not.toHaveProperty('ui:widget', 'hidden');
    expect(filtered.spec.processor).not.toHaveProperty('ui:widget', 'hidden');
    expect(filtered.spec.processor.addZone).not.toHaveProperty('ui:widget', 'hidden');

    // Hidden field
    expect(filtered.spec.profile).toHaveProperty('ui:widget', 'hidden');
  });
});
