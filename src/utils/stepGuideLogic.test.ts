import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNextStepPrompt,
  computeStepProgressPercent,
  parseStepGuideResponse,
  sanitizeStepHistory,
} from './stepGuideLogic';

test('parseStepGuideResponse parses valid JSON and normalizes bounds', () => {
  const result = parseStepGuideResponse(
    JSON.stringify({
      stepNumber: 2,
      totalEstimatedSteps: 4,
      instruction: 'Open portal.scchousingauthority.org and click Register.',
      actionButtonLabel: 'Done, Next Step',
      isCompleted: false,
    })
  );

  assert.deepEqual(result, {
    stepNumber: 2,
    totalEstimatedSteps: 4,
    instruction: 'Open portal.scchousingauthority.org and click Register.',
    actionButtonLabel: 'Done, Next Step',
    isCompleted: false,
  });

  const fenced = parseStepGuideResponse(
    '```json\n{"stepNumber":1,"totalEstimatedSteps":3,"instruction":"Gather photo ID.","actionButtonLabel":"Next","isCompleted":false}\n```'
  );
  assert.equal(fenced.stepNumber, 1);
  assert.equal(fenced.instruction, 'Gather photo ID.');
});

test('parseStepGuideResponse clamps totalEstimatedSteps >= stepNumber and supplies default label', () => {
  const result = parseStepGuideResponse(
    JSON.stringify({
      stepNumber: 3,
      totalEstimatedSteps: 2,
      instruction: 'Review your email for confirmation.',
      actionButtonLabel: '',
      isCompleted: true,
    })
  );

  assert.equal(result.stepNumber, 3);
  assert.equal(result.totalEstimatedSteps, 3);
  assert.equal(result.actionButtonLabel, 'Finish');
  assert.equal(result.isCompleted, true);
});

test('parseStepGuideResponse throws on invalid JSON or missing instruction', () => {
  assert.throws(() => parseStepGuideResponse(''), /Empty response/);
  assert.throws(() => parseStepGuideResponse('not-json'), /Unable to parse/);
  assert.throws(
    () =>
      parseStepGuideResponse(
        JSON.stringify({
          stepNumber: 1,
          totalEstimatedSteps: 2,
          instruction: '   ',
          actionButtonLabel: 'Next',
          isCompleted: false,
        })
      ),
    /missing an instruction/
  );
});

test('sanitizeStepHistory filters invalid turns and caps length', () => {
  const raw = [
    { role: 'user', text: ' How do I start? ' },
    { role: 'assistant', text: 'bad role' },
    { role: 'model', text: '' },
    { role: 'model', text: '{"stepNumber":1}' },
  ];

  assert.deepEqual(sanitizeStepHistory(raw), [
    { role: 'user', text: 'How do I start?' },
    { role: 'model', text: '{"stepNumber":1}' },
  ]);
  assert.deepEqual(sanitizeStepHistory(null), []);
});

test('buildNextStepPrompt and computeStepProgressPercent behave deterministically', () => {
  const step = {
    stepNumber: 2,
    totalEstimatedSteps: 4,
    instruction: 'Complete assessment.',
    actionButtonLabel: 'Done, Next Step',
    isCompleted: false,
  };

  assert.equal(
    buildNextStepPrompt(step),
    'Done with Step 2. Please give me the next step.'
  );
  assert.equal(computeStepProgressPercent(2, 4, false), 50);
  assert.equal(computeStepProgressPercent(3, 4, true), 100);
});
