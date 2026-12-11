import { Field, Input, Select, Textarea } from "@/components/ui/input";

export type ProfileDefaults = {
  displayName?: string;
  schoolId?: string | null;
  major?: string | null;
  bio?: string | null;
};

export function ProfileFields({
  schools,
  defaults,
  errors,
  withBio,
}: {
  schools: { id: string; label: string }[];
  defaults: ProfileDefaults;
  errors?: Record<string, string>;
  withBio?: boolean;
}) {
  return (
    <>
      <Field
        label="이름(활동명)"
        htmlFor="displayName"
        error={errors?.displayName}
        hint="동아리와 업체에 표시되는 이름이에요."
      >
        <Input
          id="displayName"
          name="displayName"
          defaultValue={defaults.displayName}
          maxLength={30}
          required
          autoComplete="name"
          aria-invalid={Boolean(errors?.displayName)}
          aria-describedby={
            errors?.displayName ? "displayName-error" : undefined
          }
        />
      </Field>
      <Field
        label="학교"
        htmlFor="schoolId"
        optional
        error={errors?.schoolId}
        hint="목록에 없으면 비워두세요. 학교 추가는 운영팀에 요청할 수 있어요."
      >
        <Select
          id="schoolId"
          name="schoolId"
          defaultValue={defaults.schoolId ?? ""}
        >
          <option value="">선택 안 함</option>
          {schools.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="전공" htmlFor="major" optional error={errors?.major}>
        <Input
          id="major"
          name="major"
          defaultValue={defaults.major ?? ""}
          maxLength={40}
          aria-invalid={Boolean(errors?.major)}
        />
      </Field>
      {withBio && (
        <Field label="한 줄 소개" htmlFor="bio" optional error={errors?.bio}>
          <Textarea
            id="bio"
            name="bio"
            defaultValue={defaults.bio ?? ""}
            maxLength={300}
          />
        </Field>
      )}
    </>
  );
}
